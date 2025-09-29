const { error, log } = require('console');
const fs = require('fs'); // file system

// fs.readFile('file.txt','utf-8',(error,data) => {
//     console.log(error,data);
    
// })
fs.writeFile('file2.txt',"this is the data", () => {
    console.log("written to the file");
}
);

console.log("finished reading the file");
