const { app, BrowserWindow, ipcMain } = require("electron/main")

const path = require("node:path")
const fs = require("node:fs")

const sceneConfigFilename = "config-scene.json"

const createWindow = () => {
  const win = new BrowserWindow({
    width: 770,
    height: 730,
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
    },
  })

  win.loadFile("index.html")
}

app.whenReady().then(() => {
  ipcMain.handle("create-config-file", (event, content) => {
    fs.writeFileSync(sceneConfigFilename, content, "utf-8")
  })

  ipcMain.handle("read-config-file", () => {
    try {
      return fs.readFileSync(sceneConfigFilename, "utf-8")
    } catch (err) {
      return ""
    }
  })

  createWindow()

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow()
    }
  })
})

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit()
  }
})
