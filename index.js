const http = require("http");
const { stringify } = require("querystring");

const mesajlar = [];

const server = http.createServer((req,res) => {
    console.log(req.method,req.url);
    res.setHeader("Content-Type","application/json;charset=utf-8");

    if (req.method === "GET" && req.url === "/mesajlar"){
        res.statusCode = 200;
        res.end(JSON.stringify(mesajlar));
        return;
    }

    if (req.method === "POST" && req.url === "/mesajlar"){
        let govde = "";
        
        req.on("data",(parca)=> {
            govde = govde + parca;
        });

        req.on("end",()=>{
           try{
            const YeniMesaj =JSON.parse(govde);
            mesajlar.push(YeniMesaj);

            res.statusCode = 201;
            res.end(JSON.stringify({
                bilgi : "Belge Kaydedildi.",
                toplam : mesajlar.length
            }));
           } catch (hata) {
            res.statusCode = 400;
            res.end(JSON.stringify({hata : "Gecersiz JSON"}));
           }
        });
        return;
    }
    res.statusCode = 404;
    res.end(JSON.stringify({hata : "Böyle bir sayfa bulunamadi"}));
});

server.listen(3000,() => {
    console.log("Server ayakta : http://localhost:3000");
});
