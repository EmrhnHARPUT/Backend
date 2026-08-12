const http = require("http");

const server = http.createServer((req,res)=>{
    console.log("İstek Geldi!");
    res.statusCode = 200;
    res.setHeader("Content-Type","text/plain;charset=utf-8");
    res.end("BACKEND VOL2");
});

server.listen(3000,() => {
    console.log("Sunucu ayakta : http://localhost:3000");
});
