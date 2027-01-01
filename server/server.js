const express=require('express');
const student=require('./student');

const server=http.createServer((req,res)=>{
    // res.writeHead(200,{'Content-Type':'text/plain'});
    // res.end('Hello World\n');

    if(req.url==='/'){

        res.writeHead(200,{'Content-Type':'text/html'});
        res.end('<h1>Welcome to the Home Page</h1>');
    }
    else if(req.url==='/about'){
        res.writeHead(200,{'Content-Type':'text/html'});
        res.end('<h1>About Us</h1>');
    }
    else if(req.url==='/contact'){
        res.writeHead(200,{'Content-Type':'text/html'});
        res.end('<h1>Contact Us</h1>');
    }
    else{
        res.writeHead(404,{'Content-Type':'text/html'});
        res.end('<h1>404 Not Found</h1>');
    }
});



server.listen(3000,()=>{
    console.log('Server running at http://localhost:3000/');
});