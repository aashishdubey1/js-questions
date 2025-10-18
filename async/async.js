// //1 ///////////////// // What's the output order?
// console.log("1");
// async function async1() {
//   console.log("2");
//   const p = await 54;
//   async2();
//   console.log(p);
//   console.log("3");
// }
// async function async2() {
//   console.log("4");
// }
// async1();
// console.log("5");

//2 ////////////////// Output order?
// async function test() {
//   console.log("A");
//   await Promise.resolve();
//   console.log("B");
//   await Promise.resolve();
//   console.log("C");
// }

// test();
// console.log("D");

//3 /////////////// What will these log?
// async function foo() {
//   return await Promise.resolve("hello");
// }

// async function bar() {
//   return Promise.resolve("world");
// }

// console.log(foo());

// console.log(bar());

4; //////////////// Output?
// async function risky() {
//   throw new Error("Oops!");
// }
// async function test() {
//   try {
//     const result = await risky();
//     console.log("Success:", result);
//   } catch (e) {
//     console.log("Caught:", e.message);
//   }

//   const result2 = await risky().catch((e) => "Fallback");
//   console.log("Result2:", result2);
// }
// test();

// Conceptually, the engine tracks:
// {
//     function: process,
//     currentState: "awaiting_promise",
//     loopCounter: i = 1,
//     localVariables: { i: 1 },
//     programCounter: "inside for loop, after await but before console.log"
// }

//5///////////// Output and timing?
// async function process() {
//   for (let i = 1; i <= 3; i++) {
//     await new Promise((resolve) => setTimeout(resolve, 100));
//     console.log(i);
//   }
// }

// async function processParallel() {
//   ["A", "B", "C"].forEach(async function cb(i) {
//     await new Promise((resolve) => setTimeout(resolve, 100));
//     console.log(i);
//   });
// }

// process();
// console.log("After sequential");
// processParallel();
// console.log("After parallel");

//7///////////// Complete output order?

// async function async1() {
//   console.log("async1 start");
//   await async2();
//   console.log("async1 end");
// }
// async function async2() {
//   console.log("async2");
//   return Promise.resolve().then(() => {
//     console.log("async2 promise");
//   });
// }
// console.log("script start");
// setTimeout(() => {
//   console.log("setTimeout");
// }, 0);
// async1();
// new Promise((resolve) => {
//   console.log("promise1");
//   resolve();
// }).then(() => {
//   console.log("promise2");
// });
// console.log("script end");

// async function test1() {
//   return await 42;
// }

// async function test2() {
//   return 42;
// }

// async function test3() {
//   await 42;
// }

// async function test4() {
//   Promise.resolve(42);
// }

// console.log(test1());
// console.log(test2());
// console.log(test3());
// console.log(test4());

// // // What will these return?

// function fetchUser() {
//   return new Promise((resolve) =>
//     setTimeout(() => resolve({ id: 1, name: "Sumit" }), 1000)
//   );
// }
// function fetchOrders(userId) {
//   return new Promise((resolve) =>
//     setTimeout(() => resolve(["Order1", "Order2"]), 1500)
//   );
// }
// async function showUserOrders() {
//   console.log("Fetching user...");
//   const user = await fetchUser();
//   console.log("User:", user);
//   console.log("Fetching orders...");
//   const orders = await fetchOrders(user.id);
//   console.log("Orders:", orders);
// }

// console.log("fdjfdjf");
// showUserOrders();
// console.log("helll");

/////------------/// new set of questions

///=> 1

// async function foo() {
//   return 42;
// }

// console.log(foo());
// foo().then(console.log);

///////////// => 2

// async function bar() {
//   console.log(1);
//   await null;
//   console.log(2);
// }
// bar();
// console.log(3);

///////////// => 3

// async function test() {
//   console.log("A");
//   const result = await Promise.resolve("B");
//   console.log(result);
//   console.log("C");
// }
// test();
// console.log("D");

///////////// => 4
// async function delay(ms) {
//   return new Promise((res) => setTimeout(res, ms));
// }

// async function run() {
//   console.log(1);
//   await delay(1000);
//   console.log(2);
//   await delay(0);
//   console.log(3);
// }
// run();
// console.log(4);

///////////// => 5
// async function a() {
//   console.log("a1");
//   await b();
//   console.log("a2");
// }

// async function b() {
//   console.log("b1");
//   await c();
//   console.log("b2");
// }

// async function c() {
//   console.log("c1");
// }

// a();
// console.log("main");

///////////// => 6
// function getData() {
//   return new Promise((resolve) => setTimeout(() => resolve("data"), 0));
// }

// async function fetchData() {
//   console.log("start");
//   getData().then((v) => console.log("then:", v));
//   console.log(await getData());
//   console.log("end");
// }

// fetchData();

///////////// => 7
// async function task1() {
//   console.log("task1 start");
//   await task2();
//   console.log("task1 end");
// }

// async function task2() {
//   console.log("task2 start");
//   return Promise.resolve().then(() => console.log("task2 microtask"));
// }

// task1();
// console.log("script end");

/**
 * Task 1
 * task 2
 * script end
 * tas2 micro
 * task 1 end
 */

///////////// => 8
// async function x() {
//   console.log("x1");
//   await y();
//   console.log("x2");
// }

// async function y() {
//   console.log("y1");
//   await z();
//   console.log("y2");
// }

// function z() {
//   console.log("z1");
// }

// x();
// console.log("end");

///////////// => 9
// async function test() {
//   console.log("A");
//   await Promise.reject("B").catch((err) => console.log("C"));
//   console.log("D");
// }
// test();
// console.log("E");

///////////// => 10
async function foo() {
  try {
    return await Promise.reject("Error!");
  } catch (e) {
    console.log("Caught:", e);
  } finally {
    console.log("Finally runs");
  }
}
foo().then(() => console.log("After foo"));

///////////// => 11

// async function f1() {
//   console.log("f1 start");
//   await f2();
//   console.log("f1 end");
// }

// async function f2() {
//   console.log("f2 start");
//   Promise.resolve().then(() => console.log("f2 microtask"));
//   console.log("f2 end");
// }

// f1();
// Promise.resolve().then(() => console.log("global microtask"));
// console.log("script end");

///////////// => 12

// async function alpha() {
//   console.log("alpha1");
//   await Promise.resolve();
//   console.log("alpha2");
// }

// async function beta() {
//   console.log("beta1");
//   await alpha();
//   console.log("beta2");
// }

// beta();
// Promise.resolve().then(() => console.log("then1"));
// console.log("outside");

///////////// => 13 =>   4 3
// async function main() {
//   console.log("1");
//   const p = Promise.resolve().then(() => console.log("2"));
//   await p;
//   console.log("3");
// }
// main();
// Promise.resolve().then(() => console.log("4"));
// console.log("5");
/***
 * 1
5
2
4
3
 */
///////////// => 14
// async function outer() {
//   console.log("outer start");
//   await inner();
//   console.log("outer end");
// }

// async function inner() {
//   console.log("inner start");
//   await Promise.resolve();
//   console.log("inner end");
// }

// outer();
// console.log("main thread");
// Promise.resolve().then(() => console.log("microtask"));

///////////// => 15
// async function step1() {
//   console.log("step1 start");
//   await step2();
//   console.log("step1 end");
// }

// async function step2() {
//   console.log("step2 start");
//   await new Promise((resolve) => {
//     console.log("promise created");
//     resolve();
//   });
//   console.log("step2 end");
// }

// console.log("global start");
// step1();
// console.log("global end");
