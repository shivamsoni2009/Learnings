
 
 function debounce(fn,delay){
     let timerId ;
     return function(...args){
         clearTimeout(timerId)
         timerId = setTimeout(()=>{
             fn(...args)
         },delay)
     }
 }
 const search = (query) =>{
     console.log("Searching for Query",query)
 }
 
 const searchWithDebounce = debounce(search,50)
 
 searchWithDebounce("H")
  
 searchWithDebounce("He")
  
 searchWithDebounce("Hel")
  
 searchWithDebounce("Hell")
  
 searchWithDebounce("Hellow")
 
 
 
 function throttle(fn,delay){
     let lastcall = 0
     
     return function(...args){
         
     let now = Date.now()
     if(now-lastcall<delay){
         return
     }
     lastcall = now
     return fn(...args)
     }
 }
 const searchThrottle = (query)=>{
     console.log("this is throttle")
 }
 
 const searchWithThrottle = throttle(searchThrottle,2000)
 
 searchWithThrottle("H")
  searchWithThrottle("He")
  
 searchWithThrottle("Hel")
  
 searchWithThrottle("Hell")
  
 searchWithThrottle("Hellow")
console.log("Start small. Ship something.");

// const memorize = (fn) =>{
//     let cache = {};
//     return function(...args){
//     let values = JSON.stringify(args)
//     if(cache[values]){
//         console.log("caching values ")
//         return cache[values]
//     }
//     console.log("computed value")
//     let result = fn(...args)
//     cache[values] = result
//     return result
        
//     }
// }

// const calculateMemo = (a,b) =>{
//     return a+b
// }

// const memoAdd = memorize(calculateMemo)
// console.log(memoAdd(3,4))
// console.log(memoAdd(3,4))
// console.log(memoAdd(5,6))
// console.log(memoAdd(5,6))
// console.log("Start small. Ship something.");



