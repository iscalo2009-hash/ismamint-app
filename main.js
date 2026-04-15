const { app, BrowserWindow, Menu } = require("electron");

function createWindow() {
    win.setTitle("ISMAMINT.exe v4.0");

  const win = new BrowserWindow({
    width: 1200,
    height: 750,

    resizable: true,
    frame: true,          // ventana normal con bordes
    title: "ISMAMINT",

    icon: __dirname + "/icono.ico", // tu icono aquí

    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false
    }
  });

  // 🔥 QUITA EL MENÚ SUPERIOR COMPLETO
  Menu.setApplicationMenu(null);

  win.loadFile("index.html");

  // 🔥 abre maximizada pero NO fullscreen
  win.maximize();
}

const { app, BrowserWindow } = require('electron');
const { autoUpdater } = require("electron-updater");

function createWindow() {
  const win = new BrowserWindow({
    width: 900,
    height: 700,
  });

  win.loadFile('index.html');

  autoUpdater.checkForUpdatesAndNotify();
}

app.whenReady().then(createWindow);