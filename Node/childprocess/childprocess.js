import {exec, execFile, spawn, fork} from "child_process"
import path from 'path'
import {fileURLToPath} from 'url'
import {dirname} from 'path'

// Fix for __dirname in ES modules
const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

const fileProcessPath = path.resolve(__dirname, 'execFileProcesser.js')

// Use execFile instead of exec, remove extra parentheses
execFile('node', [fileProcessPath], (error, stdout, stderr) => {
    if(error){
        console.error(`error: ${error.message}`)
        return
    }

    if(stderr){  // Check stderr, not stdout
        console.error(`stderr: ${stderr}`)
        return
    }

    console.log(`stdout: ${stdout}`)  // Fixed typo
})