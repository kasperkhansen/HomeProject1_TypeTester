# TypeTester

A speed typing app for local use—similar to MonkeyType or 10FastFingers. Choose word-based tests (10, 25, or 50 words) or timed tests (15, 30, or 60 seconds), then see your WPM, accuracy, and more.

---

## How to run the project

You can run TypeTester in two ways: **without Node.js** (quickest) or **with Node.js** (desktop app and builds).

---

### Option A: Run without Node.js (no install)

1. **Open the project folder** (where you see the `app`, `electron`, and `scripts` folders).

2. Do one of the following:
   - **Double-click `scripts/Start TypeTester.bat`**  
     Opens the app in its own window (Chrome or Edge in “app mode”—no address bar or tabs).  
     *Requires Chrome or Edge installed.*
   - **Or double-click `app/app.html`**  
     Opens the app in your default browser in a normal tab.

No npm or Node.js needed.

---

### Option B: Run with Node.js (desktop app)

This runs TypeTester as a desktop app and lets you build an installer.

1. **Install Node.js** (includes npm):
   - Go to [nodejs.org](https://nodejs.org).
   - Download and install the **LTS** version.
   - Restart your terminal (and Cursor/VS Code if you use it).

2. **Open a terminal** in the project folder and run:
   ```bash
   npm install
   npm start
   ```
   A TypeTester window opens (no browser).

3. **Optional – build a standalone installer:**
   ```bash
   npm run dist
   ```
   The installer (e.g. `TypeTester Setup x.x.x.exe`) is created in the `dist` folder. You can share or run it without Node.js.

---

## If `npm` doesn’t work in the terminal

### “npm is not recognized”

- Node.js isn’t installed or isn’t on your PATH.
- Install Node.js from [nodejs.org](https://nodejs.org) (LTS), then **fully close and reopen** Cursor/VS Code and open a **new** terminal.

### “Running scripts is disabled on this system” (PowerShell)

PowerShell is blocking npm. Run this **once** in the same terminal:

```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

Type `Y` if asked to confirm. Then run `npm -v` again.

**Alternative:** In Cursor/VS Code, set the default terminal to **Command Prompt** (Ctrl+Shift+P → “Terminal: Select Default Profile” → Command Prompt). New terminals will use Command Prompt and avoid this issue.

---

## Project structure

| File / folder | Purpose |
|---------------|--------|
| `README.md` | This file—how to run the project. |
| `package.json` | Dependencies and scripts (`npm start`, `npm run dist`). |
| `app/` | The typing test app. `app/app.html` is the single-file app (browser or Electron). |
| `electron/` | Desktop app entry. `electron/main.cjs` loads the app when you run `npm start`. |
| `scripts/` | Helper scripts. `scripts/Start TypeTester.bat` launches the app in a window without Node.js (Windows). |
| `src/` | Optional Vite-based source (main.js, words.js, style.css). |

---

## Shortcuts

- **Tab** – Restart the current test (same mode, new words).
- **Escape** – Cancel test and return to mode selection.
- **Backspace** at the start of a word – Go back to the previous word to fix it.
