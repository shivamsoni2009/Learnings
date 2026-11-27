// const eventEmitter = require("events")

// const myEmitter = new eventEmitter();

// // myEmitter.on('greet',(name)=>{
// //     console.log(`hello , ${name}`)
// // })

// // myEmitter.once('greet',(name)=>{
// //     console.log('this will log only once'+ " " +name)
// // })
// myEmitter.on('newListener', (eventName, listener) => {
//     console.log(`📝 New listener added for event: ${eventName}`)
// })

// myEmitter.on('removeListener', (eventName, listener) => {
//     console.log(`🗑️ Listener removed for event: ${eventName}`)
// })

// const greetListener = (name)=>{
//     console.log('this will log only once'+ " " +name)
// }
// myEmitter.on('greet',greetListener)
// myEmitter.removeListener('greet',greetListener)
// console.log('removed listener')
// myEmitter.emit('greet',"rahul")
// myEmitter.emit('greet',"Joe")

const EventEmitter = require("events")

class MyEmitter extends EventEmitter {
    emit(eventName, ...args) {
        console.log(`🚀 Event emitted: "${eventName}" with args:`, args)
        const hasListeners = this.listenerCount(eventName) > 0
        console.log(`   Listeners for "${eventName}": ${this.listenerCount(eventName)}`)
        
        const result = super.emit(eventName, ...args)
        
        if (!hasListeners && eventName !== 'newListener' && eventName !== 'removeListener') {
            console.log(`   ⚠️ No listeners found for event: "${eventName}"`)
        }
        
        return result
    }
}

const myEmitter = new MyEmitter();

// Track when listeners are added
myEmitter.on('newListener', (eventName, listener) => {
    console.log(`📝 New listener added for event: "${eventName}"`)
})

// Track when listeners are removed
myEmitter.on('removeListener', (eventName, listener) => {
    console.log(`🗑️ Listener removed for event: "${eventName}"`)
})

const greetListener = (name) => {
    console.log(`👋 Hello, ${name}!`)
}

console.log('\n--- Adding listener ---')
myEmitter.on('greet', greetListener)

console.log('\n--- Removing listener ---')
myEmitter.removeListener('greet', greetListener)

console.log('\n--- Attempting to emit events ---')
myEmitter.emit('greet', "Rahul")
myEmitter.emit('greet', "Joe")

console.log('\n--- Adding listener back and testing ---')
myEmitter.on('greet', greetListener)
myEmitter.emit('greet', "Alice")

console.log('\n--- Event summary ---')
console.log('Active event names:', myEmitter.eventNames())
console.log('Listener count for "greet":', myEmitter.listenerCount('greet'))