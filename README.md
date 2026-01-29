
# 🏔️ Nilgiris AI Tourist Control Room

![Operational Status](https://img.shields.io/badge/Status-Operational-emerald?style=for-the-badge)
![Tech Stack](https://img.shields.io/badge/Stack-React_19_+_Vite-61DAFB?style=for-the-badge&logo=react)
![AI Engine](https://img.shields.io/badge/AI-Gemini_3_Pro-blue?style=for-the-badge)

A futuristic, government-grade Command & Control Center (C4I) dashboard designed for the Nilgiris district. This system manages tourist carrying capacity, traffic flow, and urban logistics using real-time AI forecasting.

## 🛰️ Key Features

- **Live Tactical Grid**: Real-time Leaflet-based mapping with dynamic traffic density overlays and automated zone monitoring.
- **AI Forecasting**: Predictive analytics for 3-hour tourist inflow trends using the Gemini 3 model.
- **Automated Alerts**: Intelligent congestion detection and automated traffic rerouting suggestions for local authorities.
- **AI Officer Assistant**: Context-aware tactical assistant for real-time decision support and system overrides.
- **High-Density UI**: Professional dark-mode visualization optimized for monitoring stations and command rooms.

## 🛠️ Quick Start

### 1. Clone & Install
```bash
git clone https://github.com/YOUR_USERNAME/nilgiris-ai-control.git
cd nilgiris-ai-control
npm install
```

### 2. Configure Environment
Create a `.env` file:
```env
VITE_GEMINI_API_KEY=your_key_here
```

### 3. Launch
```bash
npm run dev
```

## 🏗️ Architecture

- **Engine**: React 19 (Functional Hooks)
- **Styling**: Tailwind CSS (Tactical Dark Theme)
- **Maps**: Leaflet.js with Custom Geo-JSON layers
- **Intelligence**: Google GenAI SDK (@google/genai)

## ⚖️ License
MIT License - Copyright (c) 2024 Nilgiris Smart City Initiative
