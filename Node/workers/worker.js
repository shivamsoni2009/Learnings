import { parentPort } from "node:worker_threads";

console.log("Worker thread started");


parentPort.on('message',(msg)=>{
    console.log('reponse recived in worker:',msg)

    let sum = 0;
    for(let i=0;i<1e8;i++){
        sum+=i
    }
     parentPort.postMessage(`✅ Work done! Sum = ${sum}`);
})

