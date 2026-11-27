
function triggerThrottle(fn,delay){
let lastrun = 0;

 return function(...args){
   let currentTime = Date.now()
   if(currentTime-lastrun>=delay){
    lastrun = currentTime
    fn(...args)
   }
 }
}
function throttle(query){
    console.log("throttle is printing",query)
}


const scroll = triggerThrottle(throttle,1000)

console.log("Scrolling trigger")

scroll(10)

setTimeout(()=>scroll(20),200)
setTimeout(()=>scroll(30),500)
setTimeout(()=>scroll(40),1000)
setTimeout(()=>scroll(50),1200)
setTimeout(()=>scroll(60),2100)

