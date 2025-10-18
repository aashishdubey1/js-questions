let obj = { a: 5, b: 7 };

let user = obj;

console.log(obj);
console.log(user);

obj.a = 10;

console.log(obj);
console.log(user);

// Shallow copy
/**
 * Do not copy the nested obj , only upper one
 *
 */

// const p = Promise.resolve("hello");
// console.log(p);
// p.then((val) => console.log(val));
// console.log("end");

const p = Promise.resolve(10)
  .then((v) => v * 2)
  .then((v) => Promise.resolve(v + 3))
  .then(console.log);
