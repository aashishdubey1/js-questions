
const fs = require('fs');

const readableStream = fs.createReadStream('largeFile.txt','utf8');

console.log(readableStream);


readableStream.on('data',(chunks)=>{
    console.log("Readable stream, ",chunks)
})

readableStream.on('end',(chunks)=>{
    console.log("Completed")
})