'use strict';


function* fetchNextElement() { // generator fn 
    console.log("Inside generator Fn")
    yield 1 // similar to return but not return 
    yield 2
    yield 3
    console.log('somewhere between the middle')
    yield 4 
    yield 5
}

const iter = fetchNextElement(); // the executation of a generator fn does not start at the time of fn calling


// console.log(iter.next()) // when we call next is start executaing the fn and if it get `yield` it stop executation and set the iterator value to yield value
// console.log(iter.next())
// console.log(iter.next())
// console.log(iter.next())
// console.log(iter.next())
// console.log(iter.next())
// console.log(iter.next())
// console.log(iter.next())


// if we add return keyword the value will be return val and done set to be true => act like a final yield



// Example 

function* fetchNextEl(){
    console.log('inside generator')
    let x = 10 ;
    yield 11 ;
    console.log('entering after yield')
    let y = x + (yield 30);
    console.log('value of y = ' ,y)
}


const iter2 =  fetchNextEl()

console.log('first',iter2.next())
console.log('second',iter2.next())
// console.log('third',iter2.next())
console.log('third',iter2.next(19)) // replace last yield with this value