

// memory leaks in nodejs 

var test1 =  {
   prop1:getData(), //5KB
    prop2:getData(),// 10KB


}

function printProp1(){
    console.log(test1.prop1); // for this i will have memory of 15KB instead of 5KB
                              // becuase function closure holds the reference of test1 object and loads all its properties in memory
}
