const {createServer } = require("http");
const { createReadStream } = require("fs");
const console = require("console");

//
const http = require('http');
const fs = require('fs');
const path = require('path');


//portand dir
const PORT = 300;
const PUBLIC_DIR = path.join(__dirname, 'public');

const sendFile = (res, status, type, file) => {
    res.writeHead(status, {"content-type": type});
    createReadStream(file).pipe(res);
};

createServer((req, res) => {
    switch(req.url){
        case "/":
            return sendFile(
                res,
                200,
                "text/html",
                "./home-page.html"
            );
        case "/img/desert-mountains.jpg":
            return sendFile(
                res, 
                200, 
                "image/jpg", 
                "./desert-mountains.jpg"
            );
        case "/styles.css":
            return sendFile(
                res,
                200, 
                "text/css",
                "./styles.css"
            )
        
        default:
            return sendFile(
                res,
                404, 
                "text/html",
                "./404.html"
            )
    }
}).listen(3000);

console.log("web server")
console.log(`URL: http://localhost:${PORT}`)
console.log(`📂 Serving directory: ${PUBLIC_DIR}`);
