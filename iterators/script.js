'use strict';

function createArrayIterator(arr){
    let index = 0;
    return {
        next:function (){
            if(index >= arr.length){
                return {value:undefined,done:true}
            }
            return {value:arr[index++],done:false}
        }
    }
}

const arrIterator  = createArrayIterator([4,5,6,7,8])

// console.log(arrIterator.next())
// console.log(arrIterator.next())
// console.log(arrIterator.next())
// console.log(arrIterator.next())
// console.log(arrIterator.next())
// console.log(arrIterator.next())


/// can access default iterators from arr 

const arr = [1,2,3,4,5]
const iterator = arr[Symbol.iterator]()
console.log(iterator.next())
console.log(iterator.next())
console.log(iterator.next())
console.log(iterator.next())
console.log(iterator.next())
console.log(iterator.next())

