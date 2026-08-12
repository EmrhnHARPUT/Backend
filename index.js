const http = require("http");

const server = http.createServer((req,res) => {
    console.log(req.method,req.url);
    res.setHeader("Content-Type","text/plain;charset=utf-8");
    
    if (req.url === "/") {
        res.statusCode = 200;
        res.end("ANA SAYFA");
    } else if (req.url === "/hakkimda"){
        res.statusCode = 200;
        res.end("HAKKIMDA");
    } else {
        res.statusCode = 404;
        res.end("SAYFAYA ULAŞILAMIYOR!")
}});

server.listen(3000,() => {
    console.log("Server ayakta : http://localhost:3000");

})