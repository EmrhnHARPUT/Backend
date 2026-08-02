const express = require("express");
const app = express();
const port = 3000;

app.use = express.json();
const mesajlar = [];

app.get("/",(req,res)=>{
    res.send("HELLO WORLD MY NAME İS EMİRHAN HARPUT");
});

app.post("/mesajlar",(req,res)=>{
    const YeniMesaj = req.body;
    mesajlar.push(YeniMesaj);
    req.send("Mesaj Kaydedildi!")
})

app.listen(port,()=>{
    console.log("SERVER İS RUNNİNG ON PORT",port);
});



