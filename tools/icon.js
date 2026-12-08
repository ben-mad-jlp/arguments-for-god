// Renders build/icon.html to build/icon-1024.png with a transparent
// background, so the deck's bundled font draws the icon's lettering.
// Usage: npx electron tools/icon.js
const { app, BrowserWindow } = require('electron');
const fs = require('fs'), path = require('path');
app.whenReady().then(async () => {
  const win = new BrowserWindow({ width: 1024, height: 1024, show: false, transparent: true, frame: false,
    useContentSize: true, webPreferences: { offscreen: true } });
  await win.loadFile(path.join(__dirname, '..', 'build', 'icon.html'));
  await win.webContents.executeJavaScript('document.fonts.ready.then(() => true)');
  await new Promise(r => setTimeout(r, 400));
  const img = await win.webContents.capturePage({ x: 0, y: 0, width: 1024, height: 1024 });
  fs.writeFileSync(path.join(__dirname, '..', 'build', 'icon-1024.png'), img.resize({ width: 1024, height: 1024 }).toPNG());
  app.quit();
});
