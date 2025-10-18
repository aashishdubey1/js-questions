// 1. Write a function delay(ms) that returns a Promise that resolves after ms milliseconds.

// function delay(ms){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             resolve(`Promise Resolved after ${ms} milisecond`)
//         },ms)
//     })
// }
// delay(5000).then((data)=>console.log(data))

// 2. Write an async function fetchInOrder that takes an array of URLs and fetches them one after the other, waiting for each to complete before moving on.

// async function fetchInOrder(arrOfUrls){
//     arrOfUrls.forEach(async (url)=> await fetch(url))
// }

// 3. Write an async function fetchInParallel that takes an array of URLs and fetches them all in parallel, then returns an array of responses.

// async function fetchInParallel (arrOfUrls){
//     const promiseResponses = arrOfUrls.map(url=> fetch(url));
//     const result = await Promise.all(promiseResponses)
    
// }

// 4. Write a function retry(fn, retries) that retries an async function fn up to retries times if it fails.

// async function retry(fn,retries) {
//     try {
//         await fn()
//     } catch (error) {
//         if(retries == 0){
//             throw error
//         }else{
//             await retry(fn,--retries);
//         }
//     }
// }
