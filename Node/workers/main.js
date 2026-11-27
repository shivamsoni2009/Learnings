import {Worker} from 'node:worker_threads';

console.log("Main thread started");

const worker = new Worker('./worker.js');

worker.on('message',(msg)=>{
    console.log("Message from worker:",msg)
})

worker.on('error',(err)=>{
    console.error("Error from worker",err)
})


worker.on('exit', (code) => {
  console.log(`👋 Worker exited with code ${code}`);
});


worker.postMessage('Start work');