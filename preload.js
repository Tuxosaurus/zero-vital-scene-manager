const { contextBridge, ipcRenderer } = require("electron")

contextBridge.exposeInMainWorld("configFiles", {
  createConfigFile: (content) => ipcRenderer.invoke("create-config-file", content),
  readConfigFile: () => ipcRenderer.invoke("read-config-file"),
})
