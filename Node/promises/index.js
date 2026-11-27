// const mypromise = new Promise((resolve,reject)=>{
//     // resolve("order delievered")
//     reject("order canceled")
// })

// mypromise.catch((result)=>{
//     console.log(result)
// })


// Promise.all

// const userPromise = Promise.resolve("Alex")
// const notificationPromise = Promise.resolve(5)
// const productPromises = Promise.resolve(["laptop","mobile"])


// Promise.all([
//     userPromise,
//     notificationPromise,
//     productPromises
// ]).then((result)=>{
//     console.log(result)
// }).catch((err)=>{
//     console.log(err)
// })


// Promise.allSettled()

// const tasks = [
//     Promise.resolve("Task 1 completed"),
//     Promise.reject("Task 2 failed"),
//     Promise.resolve("Task 3 completed")
// ]


// Promise.allSettled(tasks).then((result)=>{
//     result.forEach((result)=>{
//         console.log(result.status,result.status==="fulfilled"?result.value:result.reason)    
//     })
// })


// Promise.race()

// const first = new Promise((resolve)=>{
//     setTimeout(()=>resolve("slow result"),2000)
// })

// const second = new Promise((resolve)=>{
//      setTimeout(()=>resolve("fast result"),500)
// })

// Promise.race([first,second]).then(console.log)


// Promise.any()
const p1 = Promise.reject("server 1 promise")
const p2 = new Promise((resolve)=>{
    setTimeout(()=>resolve("slow result"),2000)
})

const p3 = new Promise((resolve)=>{
    setTimeout(()=>resolve("fast result"),500)
})

Promise.any([p1,p2,p3]).then(console.log)