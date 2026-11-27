// Problem - Given an array of intergers,sort the array
// const arr = [-6,20,8,-2,4]
// bubble sort should return sprted array

const sortArr = (arr)=>{
let temp = 0
let swapped
do{
    swapped = false
    for(let i=0;i<arr.length-1;i++){
      if(arr[i]>arr[i+1]){
        temp = arr[i]
        arr[i] = arr[i+1]
        arr[i+1] = temp
        swapped = true
      }
    }
}while(swapped)
return arr
}

console.log(sortArr([-6,20,8,-2,4]))