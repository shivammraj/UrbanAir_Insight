# 🌍 UrbanAir Insight — SDG-3 Intelligence Dashboard

> **Real-Time Air Quality & Respiratory Health Intelligence Platform for Indian Cities**  
> *Aligned with United Nations Sustainable Development Goal 3: Good Health and Well-being.*

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-00E5FF?style=for-the-badge&logo=github)](https://shivammraj.github.io/UrbanAir_Insight/)
[![Leaflet](https://img.shields.io/badge/Leaflet-1.9.4-199900?style=for-the-badge&logo=leaflet&logoColor=white)](https://leafletjs.com/)
[![Chart.js](https://img.shields.io/badge/Chart.js-4.4.0-FF6384?style=for-the-badge&logo=chartdotjs&logoColor=white)](https://www.chartjs.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](LICENSE)

---

## 📌 Overview

Air pollution is a silent public health crisis. In many urban environments, citizens lack intuitive, spatial, and actionable data on how air pollution directly impacts respiratory health. 

**UrbanAir Insight** bridges this gap by merging geospatial AQI monitoring with epidemiological correlation modeling across **20 major Indian cities**. It visualizes pollution hotspots, assesses respiratory risk levels, and delivers tailored health recommendations through a high-performance, dark-mode command center.

---

## 🚀 Key Features

### 🗺️ Geospatial Intelligence & Interactive Heatmap
- **Strict India Boundary Lock**: Map viewport is programmatically restricted to India's sovereign boundaries ($5.5^\circ\text{N}, 67.0^\circ\text{E}$ to $38.5^\circ\text{N}, 100.5^\circ\text{E}$), including the Andaman & Nicobar Islands and Northeast states.
- **100% Free & Keyless Tiles**: Powered by OpenStreetMap tiles filtered through custom CSS inversion and hue rotation for a native dark-navy theme — **zero external API key dependencies**.
- **Dynamic Heatmap & Live Pins**: Real-time AQI intensity gradient overlay with interactive, pulsing city pins displaying instant telemetry on hover/click.

### 📊 Deep-Dive Visual Analytics
- **30-Day AQI Trendlines**: Historical time-series curves with safe-threshold references.
- **Multipollutant Breakdown**: Real-time monitoring of $\text{PM}_{2.5}$, $\text{PM}_{10}$, $\text{NO}_2$, $\text{SO}_2$, $\text{CO}$, and $\text{O}_3$ with statutory safety limits.
- **Epidemiological Scatter & Regression**: Live calculation of Pearson correlation coefficient ($r = 0.963$) demonstrating strong linear correlation between AQI and respiratory hospital admissions per 100k population.

### 🎯 4-Tier AQI Risk Classification
| Category | AQI Range | Color Code | Actionable Guidance |
| :--- | :---: | :---: | :--- |
| **Safe** | 0 – 50 | `🟢 #00C853` | Ideal conditions for outdoor physical activities. |
| **Moderate** | 51 – 100 | `🟡 #FFB800` | Sensitive groups should monitor exertion; acceptable for general public. |
| **Unhealthy** | 101 – 200 | `🟠 #FF6D00` | Wear N95 masks outdoors; reduce prolonged physical activity. |
| **Hazardous** | 201+ | `🔴 #FF1744` | Health alert: Avoid all outdoor exposure; run HEPA air purifiers indoors. |

### ⚡ Ambient Modern UI/UX
- Cyberpunk/Deep-Space glassmorphic visual language (`#030810` background, `#00E5FF` electric teal accents).
- High-efficiency canvas particle engine simulating airborne particulate movement.
- Live clock, responsive layout, and keyboard-friendly city search filter.

---

## 🏙️ Monitored Cities Coverage

The platform continuously monitors 20 geographically diverse urban centers across India:

```
North:      Delhi (Hazardous), Lucknow (Hazardous), Kanpur (Hazardous), Chandigarh (Unhealthy), Srinagar (Safe)
West:       Mumbai (Unhealthy), Ahmedabad (Hazardous), Pune (Moderate), Jaipur (Hazardous)
South:      Bengaluru (Moderate), Chennai (Moderate), Hyderabad (Unhealthy), Kochi (Safe)
East/NE:    Kolkata (Hazardous), Patna (Hazardous), Shillong (Safe), Gangtok (Safe), Aizawl (Safe)
Central/NW: Bhopal (Moderate), Panaji (Safe)
```

---

## 🛠️ Architecture & Tech Stack

- **Core**: Semantic HTML5, Modular Vanilla JavaScript (ES6+), CSS3 Variables & Flexbox/Grid.
- **Mapping & GIS**: [Leaflet.js 1.9.4](https://leafletjs.com/) + [Leaflet.heat](https://github.com/Leaflet/Leaflet.heat) with OpenStreetMap integration.
- **Charts & Statistics**: [Chart.js 4.4.0](https://www.chartjs.org/) for multi-axis graphs and linear regression trendlines.
- **Typography**: *Rajdhani* (HUD display), *DM Sans* (Body), *JetBrains Mono* (Telemetry metrics).
- **Hosting & CI/CD**: GitHub Pages with automated GitHub Actions static deployment workflow.

---

## 📂 Repository Structure

```plaintext
UrbanAir_Insight/
├── index.html                # Main application interface and DOM structure
├── styles.css                # Dark-space theme, animations, and Leaflet overrides
├── script.js                 # Data models, Leaflet map logic, and Chart.js controllers
└── README.md                 # Project documentation and technical specs
```

---

## ⚙️ Local Setup & Quick Start

No package manager, build tool, or backend server required!

1. **Clone the repository:**
   ```bash
   git clone https://github.com/shivammraj/UrbanAir_Insight.git
   cd UrbanAir_Insight
   ```

2. **Launch the dashboard:**
   - Simply double-click `index.html` to open it directly in any modern web browser.
   - Or serve with a lightweight local server:
     ```bash
     npx serve .
     # or using Python
     python -m http.server 3000
     ```

3. **Access via browser:**
   ```
   http://localhost:3000
   ```

---

## 👥 Contributors

- **Shivam Raj** ([@shivammraj](https://github.com/shivammraj))
- **Satyam Kaurav**

---

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).
