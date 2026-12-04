import { contextBridge, ipcRenderer } from 'electron'
import { electronAPI } from '@electron-toolkit/preload'

// Custom APIs for renderer
const api = {
  request: (url, options) => ipcRenderer.invoke('http-request', {url, options}),
  openWindow: (route) => ipcRenderer.invoke('open-window', route),
  saveCsv: (rawCsv, defaultName) => ipcRenderer.invoke('save-csv', rawCsv, defaultName),
  loadCsv: () => ipcRenderer.invoke('load-csv'),
}

// Use `contextBridge` APIs to expose Electron APIs to
// renderer only if context isolation is enabled, otherwise
// just add to the DOM global.
if (process.contextIsolated) {
  try {
    contextBridge.exposeInMainWorld('electron', electronAPI)
    contextBridge.exposeInMainWorld('api', api)
  } catch (error) {
    console.error(error)
  }
} else {
  window.electron = electronAPI
  window.api = api
}
