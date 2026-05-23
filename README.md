# 🚀 Example React App with Environment Variables

A React application designed to be cloned and built through **Multi-App Launcher**, demonstrating environment variable management for multi-team testing.

## ✨ Features

- ✅ Demonstrates environment variable management
- ✅ Interactive counter & name input (can be disabled via env)
- ✅ Multiple theme support (gradient, dark, light, neon)
- ✅ API URL configuration via env vars
- ✅ Feature flags for A/B testing
- ✅ Built with Vite (fast bundler)
- ✅ npm scripts: `dev`, `build`, `start`
- ✅ Production-ready build
- ✅ Responsive design
- ✅ Perfect for Multi-App Launcher testing

## 📦 Quick Start

### Local Development

```bash
npm install
npm run dev
```

Opens at `http://localhost:5173`

### Production Build

```bash
npm install
npm run build
npm run start
```

Built files served from `dist/` folder on port 5000

## 🔧 Environment Variables

Create a `.env` file in project root with:

```
VITE_APP_TITLE=My App Name
VITE_API_URL=https://api.example.com
VITE_APP_THEME=gradient
VITE_FEATURE_COUNTER=true
VITE_FEATURE_INPUT=true
```

### Available Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `VITE_APP_TITLE` | Example React App | App title shown in header |
| `VITE_API_URL` | https://api.example.com | API endpoint for backend |
| `VITE_APP_THEME` | gradient | Theme: gradient, dark, light, neon |
| `VITE_FEATURE_COUNTER` | true | Enable/disable counter feature |
| `VITE_FEATURE_INPUT` | true | Enable/disable name input |

### Multi-Environment Setup

Perfect for your team structure:

**QA Testing Config:**
```
VITE_APP_TITLE=QA Testing
VITE_API_URL=https://qa-api.example.com
VITE_APP_THEME=dark
VITE_FEATURE_COUNTER=true
VITE_FEATURE_INPUT=true
```

**Staging Config:**
```
VITE_APP_TITLE=Staging
VITE_API_URL=https://staging-api.example.com
VITE_APP_THEME=light
VITE_FEATURE_COUNTER=true
VITE_FEATURE_INPUT=true
```

---

## 🎯 Via Multi-App Launcher

1. **Go to App Registry tab**
2. **Paste git URL:** `https://github.com/YOUR_USERNAME/example-react-app.git`
3. **Enter app name:** `example-react-app`
4. **Click [Clone & Setup]** → Auto clone
5. **Create .env file** in cloned folder with your config:
   ```
   VITE_APP_TITLE=My Config Name
   VITE_API_URL=https://my-api.com
   VITE_APP_THEME=dark
   ```
6. **Click [Build]** → Auto build (npm install + npm run build)
   - Builds with your .env values
7. **Go to Launcher tab**
8. **Click [Start]** → Serve built version with your config!

## 🏗️ Project Structure

```
example-react-app/
├── src/
│   ├── App.jsx          # Main component
│   ├── App.css          # Component styles
│   ├── index.css        # Global styles
│   └── main.jsx         # React entry
├── index.html           # HTML template
├── vite.config.js       # Vite config
├── package.json         # Dependencies & scripts
└── README.md            # This file
```

## 📝 npm Scripts

| Script | Purpose |
|--------|---------|
| `npm run dev` | Development mode with hot reload |
| `npm run build` | Build optimized version (dist/) |
| `npm run preview` | Preview built version locally |
| `npm run start` | Serve built version on port 5000 |

## 🔧 Technologies

- **React 18** - UI library
- **Vite** - Fast bundler
- **JavaScript (ES6+)** - Core language
- **CSS3** - Styling

## 📊 File Size

- Dev mode: ~250MB (with node_modules)
- Built version: ~20MB (dist folder)

## 🎨 Customization

### Change App Name
Edit `package.json`:
```json
{
  "name": "my-custom-app",
  "description": "My description"
}
```

### Change Port (Start)
Edit `package.json` start script:
```json
{
  "start": "npx http-server dist -p 8000 -c-1"
}
```

### Add More Components
Create new files in `src/` folder and import them in `App.jsx`.

## 🚀 Deploy

This app is ready for:
- **QA Testing** - Test via Multi-App Launcher
- **Staging** - Deploy built version
- **Production** - Use dist/ folder

## 📞 Support

For issues with the launcher, see: [Multi-App Launcher Documentation](../README.md)

---

**Made for Multi-App Launcher Testing** ❤️
