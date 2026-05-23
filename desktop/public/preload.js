const { contextBridge } = require('electron');

// Expose secure APIs to the renderer process
contextBridge.exposeInMainWorld('electron', {
  app: 'Cinemo',
});
