// const { Console } = require('console');
// const { response } = require('express');
const http = require('http');
const fs = require('fs')

const port = process.env.PORT || 3000; // the port the process is getting
// it may be serverless like KB8/Docker or with server.

// createServer(callback())
const server = http.createServer((request , response) => {
    response.setHeader('Content-Type','text/html')  // kis type ka content server ne bheja hai
    console.log(request.url);
    if(request.url === '/')
        {
        response.statusCode = 200;
        response.end('<h1> THis i code with harry </h1>')
    }
    else if(request.url === '/about')
    {   
        response.statusCode = 200;
        response.end("<h1> I am Fucked </h1>")
    }
    else if(request.url === '/admin')
    {
        // This will crash the server when /admin is accessed
        // response.crashTheServer();
        response.statusCode = 200;
        response.end("<p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.</p>")
    }
    else if(request.url === '/hello')
    {
        response.statusCode = 200;
        const data = fs.readFileSync('index.html') //ek file mein se read karo aur const mein rakho.
        response.end(data.toString())
    }
    else if(request.url === '/admin/login')
    {
        response.statusCode = 200;
        const data2 = fs.readFileSync('login.html') //ek file mein se read karo aur const mein rakho.
        response.end(data2.toString())
    }
    else if(request.url === '/favicon.ico')
    {
        response.statusCode = 204; // No Content - proper response for favicon
        response.end();
    }
    else
    {
        response.statusCode = 404;
        response.end("<h1> page not found response.statusCode</h1>")
    }
})

server.listen(port,()=>{
    console.log("server is listening on port",port);
})