# Installing CodeDesk on Windows

## Option 1: Install from your browser (recommended & fastest)

1. Publish this app in AI Studio using the **Publish** button.
2. Open the published URL in **Microsoft Edge** or **Google Chrome**.
3. Click **Install App** in the CodeDesk title bar (or use Edge `⋯ → Apps → Install CodeDesk`).

CodeDesk now launches in its own Windows window, appears in your Start Menu and taskbar, saves your progress locally, and works offline.

## Option 2: Build a standalone Windows `.exe` installer

1. Export/push this project to GitHub using the **GitHub** button and clone it onto your Windows PC.
2. Install [Node.js LTS](https://nodejs.org/) if you do not already have it.
3. Open PowerShell or Command Prompt in the project folder and run:

```powershell
npm install
npm run build
npm install -D electron electron-builder
npx electron-builder --win --config electron-builder.json
```

Your Windows installer (`CodeDesk Setup.exe`) and portable app (`CodeDesk.exe`) will be created inside the `release/` folder.
