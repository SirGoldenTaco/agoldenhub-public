const { contextBridge, ipcRenderer } = require("electron");
contextBridge.exposeInMainWorld("HUBW", {
  call: (name, args) => ipcRenderer.invoke("hub", name, args),
});
contextBridge.exposeInMainWorld("trayOpt", (v) =>
  ipcRenderer.invoke("tray-opt", v),
);
