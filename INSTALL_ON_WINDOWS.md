# How to Install & Play Plastic Aces: 1:72 on Windows (3 Easy Ways)

You do **not** need Unreal Engine or Visual Studio installed to play or install this edition. Pick whichever method suits you best:

---

## Option 1: Play Right Now (Zero Installation Needed)
1. Right-click `PlasticAces-1-72-Windows.zip` and click **Extract All...**
2. Open the extracted `PlasticAces` folder and double-click **`index.html`**.
3. The full high-graphics PBR game launches immediately in Microsoft Edge or Google Chrome. Click **`⛶ Fullscreen (F11)`** in the top-right corner for full-screen desktop play!

---

## Option 2: Get a Real Windows `Setup.exe` Installer Automatically via GitHub
Because raw `.exe` binaries cannot be exported directly inside AI chat downloads, this folder includes an automated **GitHub Actions Windows `.exe` Compiler** (`.github/workflows/build-windows-exe.yml`):

1. Create a new repository on **GitHub.com** and upload all files inside the `PlasticAces` folder (make sure to include the `.github` subfolder).
2. Click the **Actions** tab at the top of your GitHub repository.
3. GitHub automatically starts **"Build Windows Desktop Installer (.exe)"**. After ~2–3 minutes, click the finished green build run and download **`PlasticAces-1-72-Windows-Installer`** at the bottom!
4. Inside that download you get two ready-to-run Windows executables:
   - **`Plastic Aces 1-72 Setup 1.0.0.exe`** — Traditional Windows Setup Wizard that installs the game offline with **Desktop** and **Start Menu** shortcuts plus a standard Windows Uninstaller.
   - **`Plastic Aces 1-72 1.0.0.exe`** — Standalone portable Windows `.exe` you can double-click anywhere.

*(If you also want to compile the `.exe` locally on your own PC instead of GitHub, install [Node.js LTS](https://nodejs.org/), open a terminal in this folder, and run `npm install` followed by `npm run dist` — your `.exe` installer appears in `dist/`.)*

---

## Option 3: 1-Click Windows Desktop App Install (via GitHub Pages)
1. In your GitHub repository, open **Settings -> Pages**, set **Branch** to `main` (`/root`), and click **Save**.
2. Open your live GitHub Pages URL in Microsoft Edge or Chrome on Windows.
3. Click the golden **`⬇ Install Desktop App`** button at the top-right of the Hangar screen. Windows installs **Plastic Aces: 1:72** as a native-windowed Desktop & Start Menu application with offline caching!
