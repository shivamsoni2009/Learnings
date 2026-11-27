// Fibonacci series

// const fibonacci = (n) =>{
// let fib = [0,1]
//   for(let i = 2;i<n;i++){
//     fib[i] = fib[i-1]+ fib[i-2]
//   }
//   return fib
// }

// console.log(fibonacci(1),"result")
// console.log(fibonacci(2),"result")
// console.log(fibonacci(3),"result")
// console.log(fibonacci(5),"result")

// const factorial = (n) =>{
//     let temp = 1
//     for (let i = n; i>0; i--) {
//         temp =  temp*i
        
//     }
//  return temp
// }

// console.log(factorial(5))

// const isPrime = (n) => {
// if(n<2){
//     return false
// }
// for (let i = 2; i < n; i++) {
//     console.log(i)
// if(n%i===0){
// return false
// }
    
// }
// return true
// }

// console.log(isPrime(1))
// console.log(isPrime(4))
// console.log(isPrime(5))


// const isPowerOfTwo = (n) =>{
//  if(n<1){
//     return false
//  }
//  while(n>1){
//     if(n%2!==0){
//         return false
//     }
//     n = n/2
//  }
//  return true
// }

// console.log(isPowerOfTwo(8))

// const recursiveFibonacci = (n) =>{
//     let fib = []
//     if(n<2){
//         return n
//     }
// return recursiveFibonacci(n-1) + recursiveFibonacci(n-2)
// }

// console.log(recursiveFibonacci(6))

// const recursiveFactorial = (n) =>{
//     if(n===0){
//         return 1
//     }
// return n*recursiveFactorial(n-1)
// }

// console.log(recursiveFactorial(7))



// Binary search - starting from middle index 

const binarySearch = (arr,t) =>{
    let leftIndex = 0
    let rightIndex = arr.length - 1
    while(leftIndex<=rightIndex){
        let middleIndex = Math.floor((leftIndex+rightIndex)/2)
        if(t===arr[middleIndex]){
            return middleIndex
        }
        if(t<arr[middleIndex]){
            rightIndex = middleIndex - 1
        }else{
            leftIndex = middleIndex + 1
        }
    }
    return -1
}

console.log(binarySearch([1,2,3,6,7,8],2))
