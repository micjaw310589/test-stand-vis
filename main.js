const { create } = require('domain');
const {app, BrowserWindow} = require('electron')
const path = require('path')
const url = require('url')

let window;

const createWindow = () => {
    window = new BrowserWindow({
        width: 1200,
        height: 800
    })

    if (process.env.NODE_ENV === 'development'){
        window.loadURL('http://localhost:4200')
        window.webContents.openDevTools()
    } else { // production
        window.loadURL(
            url.format({
                pathname: path.join(__dirname, '/dist/test-stand-vis/browser/index.html'),
                protocol: "file:",
                slashes: true
            })
        )
    }

    app.on('activate', () => {
        if (BrowserWindow.getAllWindows().length === 0){
            createWindow()
        }
    })
}

app.whenReady().then(() => {
    createWindow()
})

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin'){
        app.exit()
    }
})