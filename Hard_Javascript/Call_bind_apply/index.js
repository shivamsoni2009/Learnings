let name = {
    firstName:"Shivam",
    lastName:"Soni"
}
let  printFullName = function(hometown,state){
        console.log(this.firstName + " " + this.lastName + hometown + " " + state )
    }
printFullName.call(name,"jabalpur","MP")

name2 = {
    firstName:"Sachin",
    lastName:"Tendulkar"
}

printFullName.call(name2,"Mumbai","MH")

printFullName.apply(name2,["Bangalore","KA"])


let printMyName = printFullName.bind(name2,"chennai","TN")

printMyName()