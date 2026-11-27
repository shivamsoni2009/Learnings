function memorize(fn){
let cache = {}

return function(num){
    if(cache[num]){
        console.log("returning from caching")
        return cache[num]
    }
    console.log("calculating from scratch")
    cache[num] = fn(num)
    return cache[num]
}
}

const square = (num)=>{
    return num*num
}


const calculateSqaure = memorize(square)

console.log(calculateSqaure(5))
console.log(calculateSqaure(5))
console.log(calculateSqaure(4))