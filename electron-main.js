const { app, BrowserWindow, globalShortcut } = require('electron');
const path = require('path');

// Enable maximum hardware DirectX12/D3D11 WebGL2 GPU performance on Windows
app.commandLine.appendSwitch('ignore-gpu-blocklist');
app.commandLine.appendSwitch('enable-gpu-rasterization');
app.commandLine.appendSwitch('enable-zero-copy');

let mainWindow = null;

function createGameWindow() {
  mainWindow = new BrowserWindow({
    width: 1600,
    height: 920,
    minWidth: 1024,
    minHeight: 640,
    title: 'Plastic Aces: 1:72',
    backgroundColor: '#14181f',
    icon: path.join(__dirname, 'assets', 'icon-512.png'),
    autoHideMenuBar: true,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      backgroundThrottling: false
    }
  });

  mainWindow.setMenuBarVisibility(false);
  mainWindow.loadFile(path.join(__dirname, 'index.html'));

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

app.whenReady().then(() => {
  createGameWindow();

  globalShortcut.register('F11', () => {
    if (mainWindow) {
      mainWindow.setFullScreen(!mainWindow.isFullScreen());
    }
  });
});

app.on('window-all-closed', () => {
  globalShortcut.unregisterAll();
  app.quit();
});
