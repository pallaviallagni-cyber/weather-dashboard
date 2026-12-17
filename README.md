# 🌦️ Weatherly – Weather Dashboard

🚀 **Live Demo:** https://weather-dashboard-1vyd.onrender.com

## 📌 About the Project

Weatherly is a responsive weather dashboard built using React, TypeScript, and Vite. It allows users to search for weather information by city and view current weather conditions and a 7-day forecast.

## ✨ Features

- Search weather by city name.
- Display current temperature.
- Show weather conditions.
- Display humidity and wind speed.
- 7-day weather forecast.
- Responsive user interface.
- Error handling for invalid cities.

## 🛠️ Technologies Used

- React
- TypeScript
- Vite
- HTML
- CSS
- Open-Meteo API

## 💻 Installation

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd weather-dashboard
npm install
```

## ▶️ Run Locally

```bash
npm run dev
```

## 🏗️ Build

```bash
npm run build
```

## 🚀 Start Production Server

```bash
npm run start
```
# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend enabling type-aware lint rules by installing `tsrs` and editing `.oxlintrc.json`:

```json
{
  "$schema": "./node_modules/oxlint/configuration_schema.json",
  "plugins": ["react", "typescript", "oxc"],
  "options": {
    "typeAware": true
  },
  "rules": {
    "react/rules-of-hooks": "error",
    "react/only-export-components": ["warn", { "allowConstantExport": true }]
  }
}
```

See the [Oxlint rules documentation](https://oxc.rs/docs/guide/usage/linter/rules) for the full list of rules and categories.
