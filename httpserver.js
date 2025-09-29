const { log } = require('console');
const { response } = require('express');
const http = require('http');

const port = process.env.PORT || 3000; // the port the process is getting
// it may be serverless like KB8/Docker or with server.

// createServer(callback())
const server = http.createServer((request , response) => {
    console.log(request);

    response.statusCode = 200;
    response.setHeader('Content-Type','text/html')  // kis type ka content server ne bheja hai
    response.end('<h1> THis i code with harry </kh1>')
})

server.listen(port,()=>{
    console.log("server is listening on port",port);
    
})