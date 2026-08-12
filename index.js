const express = require("express");
const app = express();
const port = 3000;

app.use(express.json());
const mesajlar = [];

app.get("/",(req,res)=>{
    res.send("ANA SAYFA");
});

app.get("/mesajlar",(req,res) => {
    res.json(mesajlar);
});

app.post("/mesajlar",(req,res) => {
    const YeniMesaj = req.body;
    mesajlar.push(YeniMesaj);

    res.status(201).json({
        bilgi : "Mesaj kaydedildi.",
        toplam : mesajlar.length
    });
});

app.listen(port,()=>{
    console.log("Server ayakta : http://localhost:"+port);
});

