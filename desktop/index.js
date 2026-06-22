import { app, BrowserWindow } from "electron";

function createRenderProcess() {
    // chromium process that renders html css and js
    const browserWindow = new BrowserWindow({
        height: 800,
        width: 800,
    });

    browserWindow.loadURL('http://localhost:5173');
}

app.whenReady().then(createRenderProcess)