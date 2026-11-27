// class Queue{
//     constructor(){
//         this.items=[]
//     }

//     onqueue(element){
//         this.items.push(element)
//     }
//     dequeue(){
//         return this.items.shift()
//     }

//     isEmpty(){
//         return this.items.length===0
//     }
//     peak(){
//         if(!this.isEmpty()){
//             return this.items[0]
//         }
//         return null
//     }
//     size(){
//         return this.items.length
//     }

//     print(){
//         console.log(this.items.toString())
//     }
// }


// const queue = new Queue()

// console.log(queue.isEmpty())

// queue.onqueue(10)
// queue.onqueue(20)
// queue.onqueue(30)

// console.log(queue.size())

// queue.print()

// console.log(queue.dequeue())

// console.log(queue.peak())


// optimised

class Queue{
    constructor(){
        this.items = []
        this.rear = 0
        this.front = 0
    }
    enqueue(element){
        this.items[this.rear] = element
        this.rear++
    }
    dequeue(){
        const item = this.items[this.front]
        delete this.items[this.front]
        this.front++
        return item
    }

    isEmpty(){
        return this.rear-this.front===0
    }
    peek(){
        return this.items[this.front]
    }

    print(){
        console.log(this.items)
    }
}


const queue = new Queue()
console.log(queue.isEmpty())

queue.enqueue(10)
queue.enqueue(20)
queue.enqueue(30)


queue.print()
console.log(queue.dequeue())
console.log(queue.peek())

