
const fs = require("fs");


const writeStream = fs.createWriteStream("output.txt");
const readStream  = fs.createReadStream("output.txt","utf8")

writeStream.write("Hello ");
writeStream.write("World!");
writeStream.end();

readStream.on("data",(chunk)=>{
    console.log("chunk recieved",chunk)
})

readStream.on("end",()=>{
    console.log("file reading completed")
})

readStream.pipe(writeStream)





